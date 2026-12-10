import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zdc6ffbrw.css';
import '../../css/t/tb6ookb5e.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<rect class="zdc6ffbrw"/><path class="tb6ookb5e"/>`,
		"fallback": "selfhst:maglane",
	});
}

export default Component;
