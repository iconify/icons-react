import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/u/utjl2s5os.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="utjl2s5os"/>`,
		"fallback": "qingicon:computer-code",
	});
}

export default Component;
