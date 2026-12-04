import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nv17brgwq.css';
import '../../css/o/o2fjm0buf.css';
import '../../css/t/tgv8p_4dr.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="nv17brgwq"/><path class="o2fjm0buf"/><path class="tgv8p_4dr"/>`,
		"fallback": "devicon:backstage-wordmark",
	});
}

export default Component;
