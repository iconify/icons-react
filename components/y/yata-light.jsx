import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hcoya1buv.css';
import '../../css/a/ao3yk8w0k.css';
import '../../css/w/wsh0x2b7a.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hcoya1buv"/><path class="ao3yk8w0k"/><path class="wsh0x2b7a"/>`,
		"fallback": "selfhst:yata-light",
	});
}

export default Component;
