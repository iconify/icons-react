import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/e/eglx4kz2r.css';
import '../../css/a/a9-27dbwn.css';
import '../../css/u/u_w69bcfe.css';
import '../../css/i/imvnoxb3p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="eglx4kz2r"/><path class="a9-27dbwn"/><path class="u_w69bcfe"/><path class="imvnoxb3p"/></g>`,
		"fallback": "kubai-line:text-quote",
	});
}

export default Component;
