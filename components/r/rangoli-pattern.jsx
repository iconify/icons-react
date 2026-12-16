import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/d/dly27ulfv.css';
import '../../css/b/b8n_i_e9y.css';
import '../../css/j/jz7_pfkxi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="dly27ulfv"/><path class="b8n_i_e9y wm-k"/><path class="jz7_pfkxi wm-a"/></g>`,
		"fallback": "withicons-kawaii:rangoli-pattern",
	});
}

export default Component;
