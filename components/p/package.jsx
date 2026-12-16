import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dkv48acbf.css';
import '../../css/o/oyx_9jtno.css';
import '../../css/z/z-pepk-xp.css';
import '../../css/t/tekv4ksdm.css';
import '../../css/u/ut86d41ql.css';
import '../../css/s/s0uyn-7lz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dkv48acbf"><path class="oyx_9jtno"/><path class="wm-shine z-pepk-xp"/><path class="tekv4ksdm wm-k"/><path class="ut86d41ql wm-a"/><path class="s0uyn-7lz wm-deco"/></g>`,
		"fallback": "withicons-kawaii:package",
	});
}

export default Component;
