import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hfdv46ima.css';
import '../../css/m/m9gu0abkh.css';
import '../../css/l/l5vc6xb-k.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hfdv46ima"/><path class="m9gu0abkh"/><path class="l5vc6xb-k"/>`,
		"fallback": "flag:de-4x3",
	});
}

export default Component;
