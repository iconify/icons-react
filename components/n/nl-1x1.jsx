import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/fad2-fb2c.css';
import '../../css/f/f8yvg6fch.css';
import '../../css/x/xyokvnbws.css';

const viewBox = {"width":512,"height":512};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="fad2-fb2c"/><path class="f8yvg6fch"/><path class="xyokvnbws"/>`,
		"fallback": "flag:nl-1x1",
	});
}

export default Component;
