import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pmst4bhhl.css';
import '../../css/t/tusk5y6rw.css';
import '../../css/p/pfr7fib0p.css';
import '../../css/g/gqxkg40oj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="pmst4bhhl"/><path class="tusk5y6rw"/><path class="pfr7fib0p"/><path class="gqxkg40oj"/></g>`,
		"fallback": "lucide-extended:drama-duotone",
	});
}

export default Component;
