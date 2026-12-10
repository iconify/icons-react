import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fs_wa9tld.css';
import '../../css/g/g60wc2s7n.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fs_wa9tld"/><path class="g60wc2s7n"/>`,
		"fallback": "flag:nato-1x1",
	});
}

export default Component;
