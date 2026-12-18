import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/y9tr6bcfx.css';
import '../../css/o/or2yi9kkt.css';
import '../../css/a/a0k-fpuzx.css';
import '../../css/y/yrilx3ngd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="y9tr6bcfx"><path class="or2yi9kkt"/><path class="a0k-fpuzx"/><path class="yrilx3ngd"/></g>`,
		"fallback": "biskit:message-question",
	});
}

export default Component;
