import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/r/rzm64mmge.css';
import '../../css/d/d5s90kbrq.css';
import '../../css/y/yzvzmb3aq.css';
import '../../css/g/gj5ylkb3e.css';
import '../../css/n/ngu0c5-1z.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="rzm64mmge"/><path class="d5s90kbrq"/><path class="yzvzmb3aq"/><path class="gj5ylkb3e"/><path class="ngu0c5-1z"/></g>`,
		"fallback": "fmicon:harmony-one-twotone",
	});
}

export default Component;
