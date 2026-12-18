import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/a/agukv5yhq.css';
import '../../css/w/wf5ztgbgt.css';
import '../../css/w/w1bid8bku.css';
import '../../css/v/vzpsneb2q.css';
import '../../css/r/rsyekcowv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="agukv5yhq"/><path class="wf5ztgbgt"/><path class="w1bid8bku"/><path class="vzpsneb2q"/><path class="rsyekcowv"/></g>`,
		"fallback": "biskit:trash-remove",
	});
}

export default Component;
