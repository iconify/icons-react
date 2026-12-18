import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/n/nvvskgbah.css';
import '../../css/d/d56_z8o7w.css';
import '../../css/b/b4o-hvahz.css';
import '../../css/a/arc26sp0g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="nvvskgbah"/><path class="d56_z8o7w"/><path class="b4o-hvahz"/><path class="arc26sp0g"/></g>`,
		"fallback": "biskit:swap-vertical",
	});
}

export default Component;
