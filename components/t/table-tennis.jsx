import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/c/cgsnqkavs.css';
import '../../css/l/lyok8tb9e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="cgsnqkavs"/><circle class="lyok8tb9e"/></g>`,
		"fallback": "lucide:table-tennis",
	});
}

export default Component;
