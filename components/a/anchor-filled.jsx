import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/j/jrvrb6xtg.css';
import '../../css/z/zqmigyeqs.css';
import '../../css/p/pt-3kkb2k.css';
import '../../css/l/lyh8c17jd.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG3xLDkdoM" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="jrvrb6xtg"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="zqmigyeqs"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="pt-3kkb2k"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="lyh8c17jd"/></g></mask><rect mask="url(#SVG3xLDkdoM)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:anchor-filled",
	});
}

export default Component;
