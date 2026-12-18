import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/mk-glsbmi.css';
import '../../css/o/ounjvng4s.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<rect class="mk-glsbmi"/><path class="ounjvng4s"/>`,
		"fallback": "selfhst:webssh",
	});
}

export default Component;
