import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i4xydol5b.css';
import '../../css/o/osg468bav.css';
import '../../css/d/d1u8afe7m.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i4xydol5b"/><path class="osg468bav"/><circle class="d1u8afe7m"/>`,
		"fallback": "flag:la-1x1",
	});
}

export default Component;
