import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/b/btolhcbkj.css';
import '../../css/n/nfl58bb8i.css';
import '../../css/r/r59-ifbsu.css';
import '../../css/d/dppl97b9w.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGbXUKudZs" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="btolhcbkj"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="nfl58bb8i"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="r59-ifbsu"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="dppl97b9w"/></g></mask><rect mask="url(#SVGbXUKudZs)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:split-filled",
	});
}

export default Component;
