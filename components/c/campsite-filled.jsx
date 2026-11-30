import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/c4svrpbcg.css';
import '../../css/c/c43yu36sh.css';
import '../../css/t/t4x8uuxcc.css';
import '../../css/w/wquehubhv.css';
import '../../css/p/pq7yelkgz.css';
import '../../css/n/n6k6edcsk.css';
import '../../css/u/ucv6uxbbg.css';
import '../../css/h/h4b65tz3x.css';
import '../../css/a/azr9y_boi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGMK7XIbRX" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="c4svrpbcg"/><path class="c43yu36sh"/></mask><g mask="url(#SVGMK7XIbRX)"><path class="t4x8uuxcc"/><path class="wquehubhv"/><path class="pq7yelkgz"/><path class="n6k6edcsk"/></g><path class="ucv6uxbbg"/><path class="h4b65tz3x"/><path class="azr9y_boi"/></g>`,
		"fallback": "kineticons:campsite-filled",
	});
}

export default Component;
