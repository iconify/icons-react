import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/r/rzm64mmge.css';
import '../../css/i/ivikcde2e.css';
import '../../css/y/yzvzmb3aq.css';
import '../../css/q/quv3c6afg.css';
import '../../css/n/ngu0c5-1z.css';
import '../../css/r/r60xu5byj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="rzm64mmge"/><path class="ivikcde2e"/><path class="yzvzmb3aq"/><path class="quv3c6afg"/><path class="ngu0c5-1z"/><path class="r60xu5byj"/></g>`,
		"fallback": "fmicon:harmony-one-broken",
	});
}

export default Component;
