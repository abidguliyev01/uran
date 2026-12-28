const sample=[
['High','Former members retain access to shared reports','8.1','Membership record M-12 shows removal at 09:00. The review log records a report view at 09:15 by the same member.','A former member could read confidential reports after removal. The evidence covers one project.','Review membership changes and revoke stale permissions.'],
['High','Private files appear in a public export','7.5','Export E-04 includes two records marked private in the project inventory.','An export recipient could see private records. The recipient list is unknown.','Apply file visibility rules to exports.'],
['Medium','Session remains active after sign-out','5.4','Session log S-18 records activity after the sign-out event.','The session may outlast the intended access window.','Review server-side session invalidation.'],
['Medium','Audit history omits role changes','4.3','Two role updates in change record R-09 have no matching audit event.','Reviewers cannot account for both role changes.','Record permission updates in the audit history.'],
['Low','Email addresses visible in activity preview','3.1','Preview P-22 shows full email addresses in three events.','Workspace members can see personal contact details.','Mask email addresses in activity previews.'],
['Low','Outdated contact on disclosure page','2.1','Directory D-03 lists a retired reporting address.','Reports could miss the review team.','Update the disclosure contact.']
].map(([severity,title,score,note,impact,fix],i)=>({severity,title,score,note,impact,fix,id:'UR-10'+(6-i),reviewed:[1,3,4].includes(i)}))

