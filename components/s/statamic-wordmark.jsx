import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/y/yh1hirbaf.css';
import '../../css/y/yjdr6lb2r.css';
import '../../css/q/q475-2bxv.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="yh1hirbaf"/><path class="yjdr6lb2r"/><path class="q475-2bxv"/>`,
		"fallback": "devicon:statamic-wordmark",
	});
}

export default Component;
