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
		"content": `<style>.dd7yknbee {
  fill: currentColor;
  d: path("M4.857 7.688c.6-.024 1.272.067 1.867.365c1.28.64 1.278 1.907 1.277 2.409V14.5a.5.5 0 0 1-1 0v-.412c-.913.666-2.01 1.094-3.13.796c-1.883-.504-2.533-3.043-.647-4.3c.714-.476 1.584-.608 2.375-.568c.49.024.97.116 1.399.249c-.015-.479-.112-1.014-.72-1.318c-.405-.202-.9-.278-1.383-.26c-.486.02-.913.132-1.17.26a.5.5 0 0 1-.448-.894c.41-.205.983-.343 1.58-.366M13.5 3.5a.5.5 0 0 1 .467.322l4 10.5a.5.5 0 1 1-.934.356L16.013 12h-5.027l-1.02 2.678a.5.5 0 1 1-.933-.356l4-10.5l.032-.07A.5.5 0 0 1 13.5 3.5m-7.952 7.515c-.661-.034-1.293.083-1.77.401c-1.116.744-.763 2.203.353 2.501c.902.24 1.937-.247 2.87-1.128v-1.464a4.7 4.7 0 0 0-1.453-.31m5.82-.015h4.264L13.5 5.402z");
}
</style><path class="dd7yknbee"/>`,
		"fallback": "fluent:text-change-case-20-regular",
	});
}

export default Component;
