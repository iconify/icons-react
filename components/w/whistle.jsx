import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/r/r8v8r_bvg.css';
import '../../css/h/ho1tsghcs.css';
import '../../css/o/oovintkwu.css';
import '../../css/m/mvt8f8l_a.css';
import '../../css/d/dolhhmbhh.css';
import '../../css/v/v3bzhxbbh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="r8v8r_bvg"/><path class="ho1tsghcs"/><path class="oovintkwu wm-shine"/><path class="mvt8f8l_a wm-k"/><path class="dolhhmbhh wm-a"/><path class="v3bzhxbbh wm-deco"/></g>`,
		"fallback": "withicons-kawaii:whistle",
	});
}

export default Component;
