import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/ezcwvzgco.css';
import '../../css/z/zg21cs7lx.css';
import '../../css/f/fgi3kmdir.css';
import '../../css/r/r772tp36f.css';
import '../../css/x/xy48-nbdn.css';
import '../../css/u/usp9kmb3n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ezcwvzgco"/><path class="zg21cs7lx"/><path class="fgi3kmdir"/><path class="r772tp36f"/><path class="xy48-nbdn"/><path class="usp9kmb3n"/></g>`,
		"fallback": "kineticons:circle-fading-check",
	});
}

export default Component;
