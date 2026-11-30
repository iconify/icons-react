import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/h/h1k8x0bcz.css';
import '../../css/e/ebaae_b7y.css';
import '../../css/a/akjqaxbhb.css';
import '../../css/s/s_joph9qy.css';
import '../../css/f/fzlptjfum.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGxn1xldAV" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="h1k8x0bcz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ebaae_b7y"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="akjqaxbhb"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="s_joph9qy"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="fzlptjfum"/></g></mask><rect mask="url(#SVGxn1xldAV)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:rat-filled",
	});
}

export default Component;
