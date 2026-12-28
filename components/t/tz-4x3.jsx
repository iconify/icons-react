import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hbii261do.css';
import '../../css/m/mrqxlbbqe.css';
import '../../css/a/ah_xfzdks.css';
import '../../css/g/gi9j6vb-u.css';

const viewBox = {"width":640,"height":480};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hbii261do"/><path class="mrqxlbbqe"/><path class="ah_xfzdks"/><path class="gi9j6vb-u"/>`,
		"fallback": "flag:tz-4x3",
	});
}

export default Component;
