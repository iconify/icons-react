import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/to_8kbctk.css';
import '../../css/i/iiqzyreqn.css';
import '../../css/o/o5ld69bgg.css';
import '../../css/y/yhdvlob1t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="to_8kbctk"/><path class="iiqzyreqn"/><path class="o5ld69bgg"/><path class="yhdvlob1t"/>`,
		"fallback": "pikaicons:ufo-solid",
	});
}

export default Component;
