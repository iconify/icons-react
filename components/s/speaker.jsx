import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/suoe8yq9n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path transform="translate(6)" class="suoe8yq9n"/>`,
		"fallback": "kubai-line:speaker",
	});
}

export default Component;
