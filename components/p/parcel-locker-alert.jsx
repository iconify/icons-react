import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/b7n-ycbdc.css';
import '../../css/a/aqg94uv8f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="b7n-ycbdc"/><path class="aqg94uv8f"/></g>`,
		"fallback": "siunta:parcel-locker-alert",
	});
}

export default Component;
