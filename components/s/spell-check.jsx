import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/b/b8sczqbkh.css';
import '../../css/r/r11jumj2p.css';
import '../../css/r/ruokm111t.css';
import '../../css/v/vir2iib6z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="b8sczqbkh wm-k"/><path class="r11jumj2p wm-a"/><path class="ruokm111t wm-s"/><path class="vir2iib6z wm-deco"/></g>`,
		"fallback": "withicons-kawaii:spell-check",
	});
}

export default Component;
