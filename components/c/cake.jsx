import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/i/iqyfnccjz.css';
import '../../css/p/pzufq0cki.css';
import '../../css/s/sd5hq1bbu.css';
import '../../css/x/x64uklb0r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="iqyfnccjz"/><path class="pzufq0cki wm-shine"/><path class="sd5hq1bbu wm-k"/><path class="wm-a x64uklb0r"/></g>`,
		"fallback": "withicons-kawaii:cake",
	});
}

export default Component;
