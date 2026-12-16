import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/d/du2yrbv0o.css';
import '../../css/r/r1ovhlbtf.css';
import '../../css/s/s6hztnhpp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="du2yrbv0o wm-k"/><path class="r1ovhlbtf wm-a"/><path class="s6hztnhpp wm-deco"/></g>`,
		"fallback": "withicons-kawaii:sort-alpha",
	});
}

export default Component;
