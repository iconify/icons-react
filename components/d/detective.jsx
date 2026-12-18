import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/ckxxrwk9b.css';
import '../../css/h/htup0e7jo.css';
import '../../css/z/zao1zbc6z.css';
import '../../css/f/faxm2pgww.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ckxxrwk9b"/><path class="htup0e7jo"/><path class="zao1zbc6z"/><path class="faxm2pgww"/></g>`,
		"fallback": "kubai-line:detective",
	});
}

export default Component;
