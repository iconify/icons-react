import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mnj6fqbmh.css';
import '../../css/c/cmf_8kuen.css';
import '../../css/q/q6yonubkm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="mnj6fqbmh"/><path class="cmf_8kuen"/><path class="q6yonubkm"/></g>`,
		"fallback": "fmicon:save-remove-bulk",
	});
}

export default Component;
