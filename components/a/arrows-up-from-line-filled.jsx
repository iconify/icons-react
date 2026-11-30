import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/n/n9xw5xb3v.css';
import '../../css/h/h_pu5qcqq.css';
import '../../css/w/wblbbebwg.css';
import '../../css/e/eym9bw7tr.css';
import '../../css/u/uih_zvhtv.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGQKMJJd7R" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="n9xw5xb3v"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="h_pu5qcqq"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wblbbebwg"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="eym9bw7tr"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="uih_zvhtv"/></g></mask><rect mask="url(#SVGQKMJJd7R)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:arrows-up-from-line-filled",
	});
}

export default Component;
