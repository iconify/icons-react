import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/e/e2270_bwc.css';
import '../../css/e/ensoy8-wd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="e2270_bwc"/><path clip-rule="evenodd" class="ensoy8-wd"/>`,
		"fallback": "lucide-extended:package-arrow-bend-up-left-filled",
	});
}

export default Component;
