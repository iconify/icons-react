import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/v/vajax-0mf.css';
import '../../css/x/xqq4_dxup.css';
import '../../css/z/z32_vqafs.css';
import '../../css/i/isegtkbbj.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGNMMzPc8G" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vajax-0mf"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="xqq4_dxup"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="z32_vqafs"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="isegtkbbj"/></g></mask><rect mask="url(#SVGNMMzPc8G)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:chart-filled",
	});
}

export default Component;
