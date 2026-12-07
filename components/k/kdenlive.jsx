import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/gjw244z6s.css';
import '../../css/i/ixg089brt.css';
import '../../css/f/fjg6ieggq.css';
import '../../css/j/je5l7jlym.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="gjw244z6s"/><path class="ixg089brt"/><path class="fjg6ieggq"/><path class="je5l7jlym"/>`,
		"fallback": "devicon:kdenlive",
	});
}

export default Component;
