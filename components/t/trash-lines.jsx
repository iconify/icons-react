import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/agukv5yhq.css';
import '../../css/n/n6kdhccvk.css';
import '../../css/a/au356acpk.css';
import '../../css/w/wf5ztgbgt.css';
import '../../css/w/w1bid8bku.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="agukv5yhq"/><path class="n6kdhccvk"/><path class="au356acpk"/><path class="wf5ztgbgt"/><path class="w1bid8bku"/></g>`,
		"fallback": "biskit:trash-lines",
	});
}

export default Component;
