import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/w/wtrv8b7py.css';
import '../../css/r/rj8r1h_gn.css';
import '../../css/g/g4pfs1b7m.css';
import '../../css/m/mariqqh8d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="wtrv8b7py"/><path class="rj8r1h_gn wm-shine"/><path class="g4pfs1b7m wm-k"/><path class="mariqqh8d wm-a"/></g>`,
		"fallback": "withicons-kawaii:lucky-coin",
	});
}

export default Component;
