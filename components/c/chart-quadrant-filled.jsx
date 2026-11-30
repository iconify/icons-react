import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/x/xj36e1b2z.css';
import '../../css/a/ae-e09b3w.css';
import '../../css/i/iwbb7ybao.css';
import '../../css/y/ypqgv0ppd.css';
import '../../css/u/udttycbrx.css';
import '../../css/w/wfnfnulfx.css';
import '../../css/x/xc65j5c7r.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG2wbT4bcD" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="xj36e1b2z"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ae-e09b3w"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="iwbb7ybao"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ypqgv0ppd"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="udttycbrx"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wfnfnulfx"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="xc65j5c7r"/></g></mask><rect mask="url(#SVG2wbT4bcD)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:chart-quadrant-filled",
	});
}

export default Component;
