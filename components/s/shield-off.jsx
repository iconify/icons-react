import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/f/f9j5l_ppj.css';
import '../../css/b/bp3gox7no.css';
import '../../css/i/iolttbcik.css';
import '../../css/h/hadydhp3h.css';
import '../../css/s/sqfuvw16g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="f9j5l_ppj"/><path class="bp3gox7no"/><path class="iolttbcik"/><path class="hadydhp3h"/><path class="sqfuvw16g"/></g>`,
		"fallback": "matita:shield-off",
	});
}

export default Component;
