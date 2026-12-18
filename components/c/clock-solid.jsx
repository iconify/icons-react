import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/k/kb70wf49g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="kb70wf49g"/>`,
		"fallback": "pikaicons:clock-solid",
	});
}

export default Component;
