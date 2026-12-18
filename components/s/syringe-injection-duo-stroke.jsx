import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/z/zdgykhb4w.css';
import '../../css/h/h7mapg9re.css';
import '../../css/e/e13wanbuk.css';
import '../../css/o/oyit2d7un.css';
import '../../css/j/jilu18pfv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path clip-rule="evenodd" class="zdgykhb4w"/><path class="h7mapg9re"/><path class="e13wanbuk"/><path class="oyit2d7un"/><path class="jilu18pfv"/>`,
		"fallback": "pikaicons:syringe-injection-duo-stroke",
	});
}

export default Component;
