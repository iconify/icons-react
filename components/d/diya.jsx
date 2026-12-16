import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/h/h4rgspq6f.css';
import '../../css/r/ruvhuqbko.css';
import '../../css/w/w-v42pbim.css';
import '../../css/z/z3ku2ibew.css';
import '../../css/u/ushin3bmn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="h4rgspq6f"/><path class="ruvhuqbko"/><path class="w-v42pbim wm-shine"/><path class="wm-k z3ku2ibew"/><path class="ushin3bmn wm-a"/></g>`,
		"fallback": "withicons-kawaii:diya",
	});
}

export default Component;
