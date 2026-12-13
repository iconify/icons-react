import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jeot6faxm.css';
import '../../css/s/sgq0b97yy.css';
import '../../css/b/btzfeyvvf.css';

const viewBox = {"width":280,"height":280,"left":186,"top":350};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<rect class="jeot6faxm"/><path class="sgq0b97yy"/><path class="btzfeyvvf"/>`,
		"fallback": "thesvg-color:astro-engine",
	});
}

export default Component;
