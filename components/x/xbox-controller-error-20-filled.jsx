import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":20,"height":20};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.empqjhgvw {
  fill: currentColor;
  d: path("M14.5 9a4.5 4.5 0 1 1 0 9a4.5 4.5 0 0 1 0-9m-1.543-5.497q.205.007.409.045l1.021.194l.148.032a2.64 2.64 0 0 1 1.705 1.352c.844 1.646 1.545 3.088 2.03 4.372A5.5 5.5 0 0 0 9.023 13h-.88a2.01 2.01 0 0 0-1.52.696c-.64.742-1.31 1.513-1.895 2.173c-.662.746-1.918.918-2.632.032c-1.087-1.35-1.301-2.832-.923-4.58c.371-1.71 1.32-3.722 2.588-6.196A2.64 2.64 0 0 1 5.614 3.74l1.021-.193a2.36 2.36 0 0 1 1.5.186l.023.012c.323.163.664.255 1 .255h1.434c.34 0 .686-.094 1.013-.261q.028-.016.055-.028c.274-.138.568-.202.856-.21q.227-.005.44.002M14.5 14.875a.625.625 0 1 0 0 1.25a.625.625 0 0 0 0-1.25m0-3.875a.5.5 0 0 0-.5.5v2a.5.5 0 0 0 1 0v-2a.5.5 0 0 0-.5-.5M10 6.25a.75.75 0 1 0 .002 1.5a.75.75 0 0 0-.001-1.5");
}
</style><path class="empqjhgvw"/>`,
		"fallback": "fluent:xbox-controller-error-20-filled",
	});
}

export default Component;
