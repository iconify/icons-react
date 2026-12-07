import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gnfamx88k.css';

const viewBox = {"width":15,"height":15};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gnfamx88k"/>`,
		"fallback": "pinhead:bear-behind-barred-fence",
	});
}

export default Component;
