import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/v/vbgv5hbgu.css';
import '../../css/a/ag0qfytky.css';
import '../../css/x/xhfw6zb5d.css';
import '../../css/r/rzd9cecwc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="vbgv5hbgu"/><path class="ag0qfytky"/><path class="xhfw6zb5d"/><path class="rzd9cecwc"/></g>`,
		"fallback": "biskit:alarm-clock",
	});
}

export default Component;
