import { getJobs } from "@/lib/api/jobs";


const BrowseJobsPage = async({searchParams}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>}) => {
        const search = await searchParams
        const urlSearch = new URLSearchParams(search as Record<string,string>)
        const query = urlSearch.toString()
        console.log("Search Params",query);
        const jobs = await getJobs(query)
    return (
        <div>
            Browse JOBS
            <div>
                {
                    jobs.map((job)=>(
                        <li key={job._id}>{job.title}</li>
                    ))
                }
            </div>
        </div>
    );
};

export default BrowseJobsPage;