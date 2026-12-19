import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r7qwa7byh.css';
import '../../css/e/ewhbrbcsw.css';
import '../../css/f/f0qkbqbup.css';
import '../../css/g/g2sx8vqaf.css';
import '../../css/a/adad2wbrb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="r7qwa7byh"/><path class="ewhbrbcsw"/><path class="f0qkbqbup"/><path class="g2sx8vqaf"/><path class="adad2wbrb"/></g>`,
		"fallback": "fmicon:mini-music-sqaure-outline",
	});
}

export default Component;
