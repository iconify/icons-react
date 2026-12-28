import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tyunv7bdc.css';
import '../../css/l/lzr3hgbsf.css';
import '../../css/q/q0poamb9n.css';
import '../../css/n/nio-e2vee.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<rect class="tyunv7bdc"/><path class="lzr3hgbsf"/><path class="q0poamb9n"/><path class="nio-e2vee"/>`,
		"fallback": "selfhst:duplicacy-exporter",
	});
}

export default Component;
