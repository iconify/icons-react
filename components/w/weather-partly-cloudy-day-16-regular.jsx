import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.e3sssdaau {
  fill: currentColor;
  d: path("M9 6a3.5 3.5 0 0 1 3.464 3h.036a2.5 2.5 0 0 1 0 5h-7a2.5 2.5 0 0 1 0-5h.036A3.5 3.5 0 0 1 9 6m0 1a2.5 2.5 0 0 0-2.5 2.5a.5.5 0 0 1-.5.5h-.5a1.5 1.5 0 1 0 0 3h7a1.5 1.5 0 0 0 0-3H12a.5.5 0 0 1-.5-.5A2.5 2.5 0 0 0 9 7m-7.058.72a.5.5 0 0 1 .293.957l-.87.266a.5.5 0 1 1-.292-.956zM5.999 4c.915 0 1.735.41 2.285 1.056a4.5 4.5 0 0 0-1.107.328a2 2 0 0 0-2.792 2.797a3.5 3.5 0 0 0-.9.456A3 3 0 0 1 6 4m-4.857.421a.5.5 0 0 1 .677-.207l.802.426a.5.5 0 0 1-.47.884l-.802-.427a.5.5 0 0 1-.207-.676M7.904 2.35a.5.5 0 1 1 .882.47l-.426.802a.5.5 0 1 1-.883-.47zm-3.515-.608a.5.5 0 0 1 .625.332l.266.869a.5.5 0 1 1-.956.293l-.267-.87a.5.5 0 0 1 .332-.624");
}
</style><path class="e3sssdaau"/>`,
		"fallback": "fluent:weather-partly-cloudy-day-16-regular",
	});
}

export default Component;
