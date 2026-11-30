import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/g/gtad020pt.css';
import '../../css/i/irz288bjy.css';
import '../../css/r/rpx_k3l-f.css';
import '../../css/x/x-k7k0bqj.css';
import '../../css/g/gwohp6bok.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGMy5licod" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="gtad020pt"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="irz288bjy"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rpx_k3l-f"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="x-k7k0bqj"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="gwohp6bok"/></g></mask><rect mask="url(#SVGMy5licod)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:shrimp-filled",
	});
}

export default Component;
