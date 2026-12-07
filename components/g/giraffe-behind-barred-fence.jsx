import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1jda_tak.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="n1jda_tak"/>`,
		"fallback": "pinhead:giraffe-behind-barred-fence",
	});
}

export default Component;
