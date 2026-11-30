import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/i/iei5q59ur.css';
import '../../css/v/v-rveib6w.css';
import '../../css/c/cln7ngfmh.css';
import '../../css/j/jfc_kxbox.css';
import '../../css/k/kjf8k2wvi.css';
import '../../css/z/zypd6obgf.css';
import '../../css/c/cl4g72wih.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="iei5q59ur"/><path class="v-rveib6w"/><path class="cln7ngfmh"/><path class="jfc_kxbox"/><path class="kjf8k2wvi"/><path class="zypd6obgf"/><path class="cl4g72wih"/></g>`,
		"fallback": "kineticons:cut-here-duotone",
	});
}

export default Component;
