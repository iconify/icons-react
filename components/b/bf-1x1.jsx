import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tcwpesbdp.css';
import '../../css/l/lo_ze6xrk.css';
import '../../css/g/g7zpl6y8j.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="tcwpesbdp"/><path class="lo_ze6xrk"/><path class="g7zpl6y8j"/>`,
		"fallback": "flag:bf-1x1",
	});
}

export default Component;
