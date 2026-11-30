import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fb11-0b2p.css';
import '../../css/b/b0jfjlbcr.css';
import '../../css/a/a9vvrcrvn.css';
import '../../css/m/m248l5bnw.css';
import '../../css/y/yqbmw5gyy.css';
import '../../css/z/z-fqwdbvr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="fb11-0b2p"/><path class="b0jfjlbcr"/><path class="a9vvrcrvn"/><path class="m248l5bnw"/><path class="yqbmw5gyy"/><path class="z-fqwdbvr"/></g>`,
		"fallback": "kineticons:rss-duotone",
	});
}

export default Component;
